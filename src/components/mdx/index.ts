/** Components available in every MDX post without importing them. */
import Theorem from "./Theorem.astro";
import Lemma from "./Lemma.astro";
import Corollary from "./Corollary.astro";
import Proposition from "./Proposition.astro";
import Definition from "./Definition.astro";
import Remark from "./Remark.astro";
import Example from "./Example.astro";
import Proof from "./Proof.astro";
import TeX from "./TeX.astro";
import LaTeX from "./LaTeX.astro";

export const mdxComponents = {
  Theorem,
  Lemma,
  Corollary,
  Proposition,
  Definition,
  Remark,
  Example,
  Proof,
  TeX,
  LaTeX,
};
