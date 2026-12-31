export async function fetchBookDetails(query) {
    try {
    const params = new URLSearchParams({
        q: query.trim(),
        fields: 'title,author_name,first_publish_year,edition_count,cover_i',
        limit: '1',
    });

    const res = await fetch(`https://openlibrary.org/search.json?${params}`, {signal: AbortSignal.timeout(5000),});

    if (!res.ok) {
        throw new Error(`HTTP fetch error: ${res.status}`);
    }

    const data = await res.json();
    return data;
    } catch(err) {
        if (err.name == 'TimeoutError') {
            err.status = 504;
        }
        else {
            err.status = 502;
        }
        throw err;
    }
}