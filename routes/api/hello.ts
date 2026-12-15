import { defineHandler } from "void";
import { getHello } from "../../src/hello";

export const GET = defineHandler(() => getHello());
