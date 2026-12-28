export default async function getSingleProducts(prodId: string) {
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${prodId}`, {
    cache: 'no-store',
  });

  const json = await res.json();
  return json.data; 
}
