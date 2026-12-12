/**
 * Cloudflare Pages Function: Projects API
 * Supports CRUD operations connected to Cloudflare D1 Database binding 'DB'
 */

export async function onRequestGet(context) {
  const { env, params } = context;
  const id = params.id ? params.id[0] : null;

  try {
    if (!env.DB) {
      return new Response(JSON.stringify({ error: "D1 Database 'DB' binding not configured" }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }

    if (id) {
      const result = await env.DB.prepare("SELECT * FROM projects WHERE id = ?").bind(id).first();
      if (!result) {
        return new Response(JSON.stringify({ error: "Project not found" }), {
          status: 404,
          headers: { "Content-Type": "application/json" }
        });
      }
      result.tech_stack = JSON.parse(result.tech_stack || "[]");
      return new Response(JSON.stringify(result), {
        headers: { "Content-Type": "application/json" }
      });
    }

    const { results } = await env.DB.prepare("SELECT * FROM projects ORDER BY display_order ASC, created_at DESC").all();
    const formatted = results.map(item => ({
      ...item,
      tech_stack: JSON.parse(item.tech_stack || "[]")
    }));

    return new Response(JSON.stringify(formatted), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}

export async function onRequestPost(context) {
  const { env, request } = context;

  try {
    const data = await request.json();
    const id = data.id || `proj-${Date.now()}`;
    const techJson = JSON.stringify(data.tech_stack || data.tech || []);

    await env.DB.prepare(
      `INSERT INTO projects (id, title, category, tech_stack, description_th, image_url, demo_url, github_url) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      id,
      data.title,
      data.category || 'Full-Stack',
      techJson,
      data.description_th || data.desc || '',
      data.image_url || data.image || '',
      data.demo_url || data.demo || '',
      data.github_url || data.github || ''
    ).run();

    return new Response(JSON.stringify({ success: true, id }), {
      status: 201,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}

export async function onRequestPut(context) {
  const { env, params, request } = context;
  const id = params.id ? params.id[0] : null;

  if (!id) {
    return new Response(JSON.stringify({ error: "Project ID is required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    const data = await request.json();
    const techJson = JSON.stringify(data.tech_stack || data.tech || []);

    await env.DB.prepare(
      `UPDATE projects SET 
       title = ?, category = ?, tech_stack = ?, description_th = ?, image_url = ?, demo_url = ?, github_url = ?
       WHERE id = ?`
    ).bind(
      data.title,
      data.category,
      techJson,
      data.description_th || data.desc || '',
      data.image_url || data.image || '',
      data.demo_url || data.demo || '',
      data.github_url || data.github || '',
      id
    ).run();

    return new Response(JSON.stringify({ success: true, id }), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}

export async function onRequestDelete(context) {
  const { env, params } = context;
  const id = params.id ? params.id[0] : null;

  if (!id) {
    return new Response(JSON.stringify({ error: "Project ID is required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    await env.DB.prepare("DELETE FROM projects WHERE id = ?").bind(id).run();
    return new Response(JSON.stringify({ success: true, deletedId: id }), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
