export const gethome = async() => {
  const response = await fetch('http://localhost:3007/api/travel');
  if (!response.ok) throw new Error('Failed to fetch home page data');
  return await response.json();
}

export const getabout = async() => {
  const response =  await fetch('http://localhost:3007/api/travel/about');
   if (!response.ok) throw new Error('Faild to fetch data');
   return await response.json();
}

export const getpackage = async() => {
  const response =  await fetch('http://localhost:3007/api/travel/package');
   if (!response.ok) throw new Error('Faild to fetch data');
   return await response.json();
}

export const getblog = async() => {
   const response =  await fetch('http://localhost:3007/api/travel/blog');
   if (!response.ok) throw new Error('Faild to fetch data');
   return await response.json();
}

export const getcontact = async() => {
  const  response = await fetch('http://localhost:3007/api/travel/contact');
  if(!response.ok) throw new Error('Faild to fetch data');
  return await response.json();
}

export const postcontact = async({ name, email, subject, message }) => {
  const response = await fetch('http://localhost:3007/api/travel/contact',
    {
      method : 'POST',
      headers : {
        "Content-Type": "application/json",
      },
      body : JSON.stringify({ name, email, subject, message })
    })
  return await response.json();
}

export const getpackagecard = async (slug) => {
 const response = await fetch(`http://localhost:3007/api/travel/packagecard/${slug}`);
  if (!response.ok) throw new Error('Failed to fetch package card data');
  return await response.json();
};

export const getpackagedetilas = async (slug) => {
  const response = await fetch(`http://localhost:3007/api/travel/package-details/${slug}`);
  if (!response.ok) throw new Error('Failed to fetch package card data');
  return await response.json();
}

export const getimageslider = async() => {
  const response = await fetch('http://localhost:3007/api/travel/imageslider');
  if (!response.ok) throw new Error('Failed to fetch imagesliders data');
  return await response.json();
}