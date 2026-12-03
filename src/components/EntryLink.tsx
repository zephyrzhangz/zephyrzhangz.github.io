import { Grid, Text } from "@chakra-ui/react";
import { ReactNode } from "react";
import { ExternalLink } from "./ExternalLink";

export const EntryGrid = ({ children }: { children: ReactNode }) => (
  <Grid templateColumns="auto 1fr" columnGap={6} rowGap={2.5} lineHeight="short">
    {children}
  </Grid>
);

export const EntryTitleLink = ({ url, children }: { url: string; children: ReactNode }) => (
  <ExternalLink
    href={url}
    color="inherit"
    _hover={{ color: "var(--accent)", textDecoration: "none" }}
  >
    {children}
  </ExternalLink>
);

interface EntryLinkProps {
  date: string;
  url: string;
  children: ReactNode;
}

export const EntryLink = ({ date, url, children }: EntryLinkProps) => (
  <>
    <Text whiteSpace="nowrap">{date}</Text>
    <EntryTitleLink url={url}>{children}</EntryTitleLink>
  </>
);
