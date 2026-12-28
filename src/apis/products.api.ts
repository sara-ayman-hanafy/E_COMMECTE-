export default async function getProducts() {
  const res = await fetch('https://ecommerce.routemisr.com/api/v1/products', {
    cache: 'no-store',
  });

  const json = await res.json();
  return json.data; 
}
