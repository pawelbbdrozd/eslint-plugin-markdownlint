import rule from "../lib/rules/md060.js";
import { ruleTester } from "./rules/ruleTester.js";

const message =
  'Table column style: Table pipe has extra space to the left for style "compact"';

const table =
  "# Table\n\n| Name    | Value |\n| ------- | ----- |\n| example | one   |\n";
const fixed = "# Table\n\n| Name | Value |\n| ------- | ----- |\n| example | one |\n";

ruleTester.run("MD060 autofix with different line endings", rule, {
  valid: [],
  invalid: [
    {
      code: table,
      options: [{ style: "compact" }],
      errors: [{ message }, { message }],
      output: fixed,
    },
    {
      code: table.replaceAll("\n", "\r\n"),
      options: [{ style: "compact" }],
      errors: [{ message }, { message }],
      output: fixed.replaceAll("\n", "\r\n"),
    },
  ],
});
