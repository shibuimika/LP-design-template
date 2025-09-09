import type { MDXComponents } from 'mdx/types';
import { FeatureItem, TestimonialCard } from '@/components/MDXComponents';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    FeatureItem,
    TestimonialCard,
  };
}