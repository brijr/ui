import { screens } from "@/components/lab/screens/catalog"
import { screenBlock } from "@/app/screens/source"
import {
  loadRegistry,
  loadRegistryItem,
  RegistryItemNotFoundError,
} from "shadcn/registry"

export const runtime = "nodejs"

// registry.json names sibling items the way GitHub installs need them
// ("brijr/ui/button"). Over HTTP the same dependency has to point back at this
// server, or the CLI would fetch it from GitHub's default branch instead.
const GITHUB_SOURCE = "brijr/ui/"

// Items only change with a deployment, and each deployment has its own cache.
const cached = { "Cache-Control": "public, max-age=0, s-maxage=86400" }

function itemNameFromParam(name: string) {
  return name.endsWith(".json") ? name.slice(0, -5) : name
}

function requestOrigin(request: Request) {
  const url = new URL(request.url)
  const host = request.headers.get("x-forwarded-host") ?? url.host
  const protocol =
    request.headers.get("x-forwarded-proto") ?? url.protocol.slice(0, -1)
  return `${protocol}://${host}`
}

function withLocalDependencies<
  T extends { registryDependencies?: string[] | undefined },
>(item: T, origin: string): T {
  if (!item.registryDependencies) {
    return item
  }

  return {
    ...item,
    registryDependencies: item.registryDependencies.map((dependency) =>
      dependency.startsWith(GITHUB_SOURCE)
        ? `${origin}/r/${dependency.slice(GITHUB_SOURCE.length)}.json`
        : dependency
    ),
  }
}

export async function GET(
  request: Request,
  context: { params: Promise<{ name: string }> }
) {
  const { name } = await context.params
  const itemName = itemNameFromParam(name)
  const origin = requestOrigin(request)

  if (itemName === "registry") {
    try {
      const registry = await loadRegistry()
      return Response.json(
        {
          ...registry,
          items: [
            ...(registry.items ?? []).map((item) =>
              withLocalDependencies(item, origin)
            ),
            ...(await Promise.all(
              screens.map(async (screen) =>
                withLocalDependencies(await screenBlock(screen, false), origin)
              )
            )),
          ],
        },
        { headers: cached }
      )
    } catch (error) {
      console.error(error)
      return Response.json(
        { error: "Failed to load registry." },
        { status: 500 }
      )
    }
  }

  try {
    const screen = screens.find((s) => "screen-" + s.name === itemName)
    if (screen)
      return Response.json(
        withLocalDependencies(await screenBlock(screen), origin),
        { headers: cached }
      )
    const item = await loadRegistryItem(itemName)
    return Response.json(withLocalDependencies(item, origin), {
      headers: cached,
    })
  } catch (error) {
    if (error instanceof RegistryItemNotFoundError) {
      return Response.json(
        { error: `Registry item "${itemName}" was not found.` },
        { status: 404 }
      )
    }

    console.error(error)
    return Response.json(
      { error: "Failed to load registry item." },
      { status: 500 }
    )
  }
}
