import "server-only";

type SepayTransaction = {
  id: number;
  bank_brand_name: string;
  account_number: string;
  transaction_date: string;
  amount_out: string;
  amount_in: string;
  accumulated: string;
  transaction_content: string;
  reference_number: string;
  code: string | null;
  sub_account: string | null;
  bank_account_id: string;
};

type SepayListResponse = {
  status: number;
  error: string | null;
  messages: { success: boolean };
  transactions: SepayTransaction[];
};

/**
 * Looks for an incoming bank transfer whose content contains `orderCode` and
 * whose amount matches `expectedAmount`. Docs: https://docs.sepay.vn/api-giao-dich.html
 */
export async function findMatchingTransaction(orderCode: string, expectedAmount: number) {
  const token = process.env.SEPAY_API_TOKEN;
  if (!token) throw new Error("Missing SEPAY_API_TOKEN env var");

  const res = await fetch("https://my.sepay.vn/userapi/transactions/list?limit=200", {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`SePay API error: ${res.status}`);
  }
  const data: SepayListResponse = await res.json();
  const transactions = data.transactions ?? [];

  return (
    transactions.find((t) => {
      const contentMatches =
        (t.code && t.code.toUpperCase().includes(orderCode.toUpperCase())) ||
        t.transaction_content?.toUpperCase().includes(orderCode.toUpperCase());
      const amountMatches = Math.round(Number(t.amount_in)) === Math.round(expectedAmount);
      return contentMatches && amountMatches;
    }) ?? null
  );
}

export function generateOrderCode(): string {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `GMTC${rand}`;
}
