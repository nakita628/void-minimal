import { defineHandler } from "void";
import type { InferProps } from "void";
import { getHello } from "../src/hello";

export type Props = InferProps<typeof loader>;

export const loader = defineHandler(() => getHello());
