import { redirect } from "@remix-run/node";
import { FIRST_COMPONENT_ID } from "~/ui/components/component-library/registry";

export const loader = () => redirect(`/component-library/${FIRST_COMPONENT_ID}`);
