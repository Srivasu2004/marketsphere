type Product = { id: string; name: string; description: string; price: string; currency: string; available_stock: number };
async function getProducts(): Promise<Product[]> {
  const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
  try {
    const res = await fetch(`${base}/api/products`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return data.items || [];
  } catch { return []; }
}
export default async function Home() {
  const products = await getProducts();
  return <main className="mx-auto max-w-6xl p-6">
    <header className="mb-10 flex items-center justify-between rounded-2xl bg-slate-900 p-6 text-white">
      <div><p className="text-sm text-sky-300">MULTI-VENDOR MARKETPLACE</p><h1 className="text-3xl font-bold">MarketSphere</h1><p className="mt-2 text-slate-300">Discover products from trusted sellers.</p></div>
      <nav className="flex gap-4 text-sm"><a href="#products">Products</a><a href="/seller">Sell with us</a><a href="/login">Sign in</a></nav>
    </header>
    <section className="mb-8"><h2 className="text-2xl font-semibold">Marketplace storefront</h2><p className="mt-1 text-slate-600">Browse the latest products and explore the seller marketplace.</p></section>
    <section id="products" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.length ? products.map(p => <article key={p.id} className="rounded-xl border bg-white p-5 shadow-sm">
        <div className="mb-4 flex h-32 items-center justify-center rounded-lg bg-slate-100 text-4xl">📦</div>
        <h3 className="font-semibold">{p.name}</h3><p className="my-2 line-clamp-2 text-sm text-slate-600">{p.description}</p>
        <div className="flex items-center justify-between"><strong>{p.currency} {p.price}</strong><span className="text-xs text-slate-500">{p.available_stock} available</span></div>
      </article>) : <div className="col-span-full rounded-xl border border-dashed bg-white p-10 text-center text-slate-600">No products are published yet. Add products through the seller API to display them here.</div>}
    </section>
    <footer className="mt-12 border-t py-6 text-sm text-slate-500">MarketSphere · Customer · Seller · Warehouse · Support · Admin</footer>
  </main>;
}
