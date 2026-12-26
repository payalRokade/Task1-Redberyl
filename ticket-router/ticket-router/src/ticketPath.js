// Encode the ID so characters like "/", "?", "#" stay inside one URL segment.
export const ticketPath = (id) => `/ticket/${encodeURIComponent(id)}`;

// "." and ".." can't be encoded this way: browsers treat them as path navigation.
export const isSafeId = (id) => id !== '' && id !== '.' && id !== '..';
