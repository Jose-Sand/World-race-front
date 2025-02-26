import type { Metadata } from "next";

export default function Metadata({ title, description }: Partial<Metadata>) {
  return (
    <>
      <title>{typeof title === 'string' ? title : ''}</title>
      <meta name="description" content={typeof description === 'string' ? description : '' } />
    </>
  );
}
