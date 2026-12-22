--[[
  demo.lua: Quarto *shortcode* that runs a finished exercise app in the page.

      {{< demo todo-list title="The finished to-do list" height="21rem" >}}

  Embeds demos/<name>/index.html, a built, self-contained version of the app,
  in an iframe. Paper cannot run an app, so other formats get nothing: pair the
  demo with an annotated picture. A missing demo aborts the render.
--]]

local function escape(s)
  return (s:gsub("&", "&amp;"):gsub('"', "&quot;"):gsub("<", "&lt;"))
end

local function demo(args, kwargs)
  if not args[1] then
    error("demo shortcode: no demo name given", 0)
  end
  local name = pandoc.utils.stringify(args[1])
  local path = "demos/" .. name .. "/index.html"
  local file = io.open((quarto.project.directory or ".") .. "/" .. path)
  if not file then
    error("demo shortcode: " .. path .. " does not exist", 0)
  end
  file:close()
  if not quarto.doc.is_format("html") then
    return pandoc.Blocks({})
  end

  local function option(key, default)
    local value = kwargs[key] and pandoc.utils.stringify(kwargs[key]) or ""
    return escape(value ~= "" and value or default)
  end
  -- Every chapter sits in a part folder, one level below the site root.
  return pandoc.RawBlock("html", string.format(
    '<iframe class="exercise-demo" src="../%s" title="%s" style="height: %s"></iframe>',
    path, option("title", "The finished app"), option("height", "21rem")))
end

return { ["demo"] = demo }
