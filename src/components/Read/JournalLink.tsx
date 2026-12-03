import { Box } from "@chakra-ui/react";
import { EntryTitleLink } from "../EntryLink";

interface JournalLinkProps {
  poems: string[];
  name: string;
  url: string;
}

const COUNT_WORDS = ["", "", "Two", "Three", "Four", "Five", "Six", "Seven"];

const formatPoems = (poems: string[]) =>
  poems.length === 1
    ? poems[0]
    : `${COUNT_WORDS[poems.length] ?? poems.length} Poems (${poems.join("; ")})`;

export const JournalLink = ({ poems, name, url }: JournalLinkProps) => (
  <Box mb={2.5} pl={4} textIndent="-1rem" lineHeight="short">
    <EntryTitleLink url={url}>
      {poems.length > 0 && `${formatPoems(poems)}, `}
      <i>{name}</i>
    </EntryTitleLink>
  </Box>
);
