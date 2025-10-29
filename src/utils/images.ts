export function imageForTitle(title: string, size = 400) {
  const q = encodeURIComponent(`${title}, food, dish, plate, overhead`);
  return `https://source.unsplash.com/featured/${size}x${size}/?${q}`;
}