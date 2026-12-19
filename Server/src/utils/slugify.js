const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '') // remove special characters
    .replace(/\s+/g, '-')         // replace spaces with -
    .replace(/-+/g, '-');         // collapse multiple - into one
}

//Unique slug for blog so two blogs never have same title
const uniqueSlug = (text) =>{
    const base = slugify(text) || 'blog';
    const suffix = Date.now().toString(36).slice(-5); // Generate a unique suffix based on the current timestamp
    return `${base}-${suffix}`;
};

module.exports = { slugify, uniqueSlug };