// @ts-ignore - Deno runtime imports
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
// @ts-ignore - ESM.sh CDN import
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req: Request) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { nome, telefone, valor, transactionId } = await req.json()

    // Validações
    if (!nome || !telefone || !valor) {
      throw new Error('Dados incompletos')
    }

    // Criar preferência no Mercado Pago
    // @ts-ignore - Deno global available in Edge Functions
    const mercadoPagoAccessToken = Deno.env.get('MERCADO_PAGO_ACCESS_TOKEN')
    
    const paymentData = {
      transaction_amount: parseFloat(valor),
      description: `Doação - 16º Culto de Ação de Graças`,
      payment_method_id: 'pix',
      payer: {
        email: `doador-${transactionId}@nomesagrado.com.br`,
        first_name: nome.split(' ')[0],
        last_name: nome.split(' ').slice(1).join(' ') || 'Doador'
      },
      external_reference: transactionId.toString(),
      // @ts-ignore - Deno global available in Edge Functions
      notification_url: `${Deno.env.get('SUPABASE_URL')}/functions/v1/webhook-pagamento`
    }

    const response = await fetch('https://api.mercadopago.com/v1/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${mercadoPagoAccessToken}`,
        'X-Idempotency-Key': transactionId.toString()
      },
      body: JSON.stringify(paymentData)
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Erro ao criar pagamento Pix: ${error}`)
    }

    const data = await response.json()
    
    // Extraindo dados do Pix
    const pixData = data.point_of_interaction?.transaction_data

    if (!pixData || !pixData.qr_code) {
       throw new Error('QR Code não gerado pelo Mercado Pago')
    }

    return new Response(
      JSON.stringify({ 
        qr_code: pixData.qr_code,
        qr_code_base64: pixData.qr_code_base64,
        payment_id: data.id 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200
      }
    )
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400
      }
    )
  }
})
