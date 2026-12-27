import { ArgTypes, Description, Primary, Stories, Subtitle, Title } from "@storybook/addon-docs/blocks";

export function ComponentDocs() {
  return (
    <>
      <Title />
      <Subtitle />
      <Description of="meta" />
      <Primary />
      <ArgTypes of="meta" />
      <Stories />
    </>
  );
}
