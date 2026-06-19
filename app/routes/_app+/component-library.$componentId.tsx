import type { LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { ComponentLibraryViewer } from "~/ui/components/component-library/component-library-viewer";
import { findComponentEntry } from "~/ui/components/component-library/registry";

export const loader = ({ params }: LoaderFunctionArgs) => {
  const entry = findComponentEntry(params.componentId ?? "");
  if (!entry) throw new Response("Component not found", { status: 404 });
  // Render functions aren't serializable — pass only the id and re-resolve the
  // entry from the (client-bundled) registry in the component.
  return json({ id: entry.id });
};

export default function ComponentRoute() {
  const { id } = useLoaderData<typeof loader>();
  const entry = findComponentEntry(id);
  if (!entry) return null;
  return <ComponentLibraryViewer entry={entry} />;
}
