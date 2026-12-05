const blogTable = document.querySelector(".blogs-cards");

function normalizeEntry(entry) {
    if (typeof entry === "string") {
        return {
            file: entry,
            title: entry.replace(/\.txt$/i, ""),
        };
    }

    if (entry && typeof entry === "object" && typeof entry.file === "string") {
        return {
            file: entry.file,
            title: entry.title || entry.file.replace(/\.txt$/i, ""),
            date: entry.date,
            excerpt: entry.excerpt,
        };
    }

    return null;
}

function formatDate(value) {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return value;
    }

    return date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

function buildRow(post) {
    const row = document.createElement("a");
    row.className = "blog-row";
    row.href = `./detailed-blog.html?blog=${encodeURIComponent(post.file)}`;

    const main = document.createElement("div");
    main.className = "blog-row__main";

    const title = document.createElement("span");
    title.className = "blog-row__title";
    title.textContent = post.title;
    main.appendChild(title);

    if (post.excerpt) {
        const excerpt = document.createElement("span");
        excerpt.className = "blog-row__excerpt";
        excerpt.textContent = post.excerpt;
        main.appendChild(excerpt);
    }

    const aside = document.createElement("div");
    aside.className = "blog-row__aside";

    if (post.date) {
        const meta = document.createElement("span");
        meta.className = "blog-row__meta";
        meta.textContent = formatDate(post.date);
        aside.appendChild(meta);
    }

    const arrow = document.createElement("span");
    arrow.className = "blog-row__arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    aside.appendChild(arrow);

    row.append(main, aside);
    return row;
}

function showNotice(message) {
    if (!blogTable) {
        return;
    }

    const notice = document.createElement("p");
    notice.className = "notice";
    notice.textContent = message;
    blogTable.replaceChildren(notice);
}

async function loadBlogs() {
    if (!blogTable) {
        return;
    }

    try {
        const response = await fetch("./blog-contents.json");

        if (!response.ok) {
            throw new Error(`Unable to load blog list (${response.status})`);
        }

        const data = await response.json();
        const posts = (Array.isArray(data) ? data : [])
            .map(normalizeEntry)
            .filter(Boolean);

        if (posts.length === 0) {
            showNotice("No posts yet.");
            return;
        }

        blogTable.replaceChildren(...posts.map(buildRow));
    } catch (error) {
        console.error("Blog list error:", error);
        showNotice("Couldn't load the post list. Please try again.");
    }
}

loadBlogs();
