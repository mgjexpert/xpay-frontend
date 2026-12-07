"use client";

import { API_DOMAIN } from "@/config/api";

export const sdkSnippets: Record<string, string> = {
  curl: `curl ${API_DOMAIN}/api/v1/payments \\
  -H "Authorization: Bearer xp_live_9f2a4c1b" \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount": 4200,
    "currency": "EUR",
    "method": "pix",
    "customer": "cus_001",
    "description": "Pro Plan — Annual"
  }'`,
  node: `import { XPay Expert } from "@XPay Expert/node";

const xp = new XPay Expert(process.env.XP_SECRET_KEY);

const payment = await xp.payments.create({
  amount: 4200,
  currency: "EUR",
  method: "pix",
  customer: "cus_001",
  description: "Pro Plan — Annual",
});

console.log(payment.id, payment.status);`,
  python: `import XPay Expert

xp = XPay Expert.Client(api_key="xp_live_...")

payment = xp.payments.create(
    amount=4200,
    currency="EUR",
    method="pix",
    customer="cus_001",
    description="Pro Plan — Annual",
)

print(payment.id, payment.status)`,
  php: `<?php
require 'vendor/autoload.php';

$xp = new XPay Expert\\Client(getenv('XP_SECRET_KEY'));

$payment = $xp->payments->create([
    'amount' => 4200,
    'currency' => 'EUR',
    'method' => 'pix',
    'customer' => 'cus_001',
    'description' => 'Pro Plan — Annual',
]);

echo $payment->id;`,
  go: `package main

import (
    "context"
    "fmt"
    "github.com/XPay Expert/go-sdk/xp"
)

func main() {
    client := xp.New(os.Getenv("XP_SECRET_KEY"))
    p, err := client.Payments.Create(context.Background(), &xp.PaymentParams{
        Amount: 4200, Currency: "EUR", Method: "pix",
        Customer: "cus_001", Description: "Pro Plan — Annual",
    })
    if err != nil { panic(err) }
    fmt.Println(p.ID, p.Status)
}`,
};
