import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

// Markdown builds on these too, so a rule here changes chat messages as well.
// Blocks space out by their neighbours, so the first and last child add no
// margin. Kit components inside (they carry a data-slot) keep their own styles.
const proseVariants = cva(
  [
    "w-full min-w-0 wrap-break-word whitespace-normal",
    // Space inside quotes and list items.
    "[&_blockquote>*+*]:mt-2 [&_li>*+:is(p,h1,h2,h3,h4,h5,h6)]:mt-2 [&_li>:is(ol,ul)]:mt-1 [&_li>:is(pre,figure,blockquote,div)]:mt-2",
    // Wrapping.
    "[&_:is(p,li)]:text-pretty [&>:is(h1,h2,h3,h4,h5,h6)]:text-balance",
    // Lists. A checkbox sits where the marker would.
    "[&_:is(li,li>p)>input]:-ms-5 [&_:is(li,li>p)>input]:me-0.5 [&_:is(li,li>p)>input]:size-3.5 [&_:is(li,li>p)>input]:align-[-0.1em] [&_li+li]:mt-1 [&_li::marker]:text-muted-foreground [&_li::marker]:tabular-nums [&_li:has(>:is(p,pre,figure,blockquote,div))+li]:mt-2 [&_li:has(>input,>p>input)]:list-none [&_ol]:list-decimal [&_ol]:ps-7 [&_ul]:list-disc [&_ul]:ps-5",
    // Inline.
    "[&_:is(blockquote,del)_:not(pre)>code]:text-foreground [&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:bg-foreground/5 [&_:not(pre)>code]:box-decoration-clone [&_:not(pre)>code]:px-1 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.875em] dark:[&_:not(pre)>code]:bg-foreground/10 [&_del]:text-muted-foreground [&_del>code]:text-foreground [&_strong]:font-medium",
    // Quotes, rules and images.
    "[&_blockquote]:border-s-2 [&_blockquote]:ps-4 [&_blockquote]:text-muted-foreground [&_img:not([data-slot])]:max-w-full [&_img:not([data-slot])]:rounded-lg [&_img:not([data-slot])]:outline-1 [&_img:not([data-slot])]:-outline-offset-1 [&_img:not([data-slot])]:outline-black/10 dark:[&_img:not([data-slot])]:outline-white/10 [&>hr]:border-border",
  ],
  {
    variants: {
      size: {
        // An article or a docs page.
        default:
          "text-base leading-relaxed [&>*+*]:mt-5 [&>*+:is(h1,h2,h3,h4,h5,h6)]:mt-10 [&>:is(h1,h2,h3,h4,h5,h6)+*]:mt-3 [&>h1]:text-2xl [&>h1]:leading-tight [&>h1]:tracking-tight [&>h2]:text-lg [&>h2]:leading-snug [&>h2]:tracking-tight",
        // A chat message, a card or a sidebar note.
        sm: "text-sm leading-relaxed [&>*+*]:mt-4 [&>*+:is(h1,h2,h3,h4,h5,h6)]:mt-6 [&>:is(h1,h2,h3,h4,h5,h6)+*]:mt-2 [&>h1]:text-xl [&>h1]:leading-snug [&>h1]:tracking-[-0.01em] [&>h2]:text-base [&>h2]:leading-snug",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

/**
 * Typography for rendered HTML or MDX, such as an article or a docs page. It
 * sets no width: add `max-w-prose` for a readable line length.
 */
function Prose({
  className,
  size = "default",
  render,
  ...props
}: Omit<PartProps<"div">, "className"> &
  VariantProps<typeof proseVariants> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "prose",
      "data-size": size,
      className: cn(
        proseVariants({ size }),
        // Headings stay regular weight: size, space and color rank them. They
        // clear a sticky header when a link jumps to them.
        "[&_:is(h1,h2,h3,h4)]:font-heading [&_:is(h1,h2,h3,h4,h5,h6)]:scroll-mt-20 [&>:is(h4,h5,h6)]:text-muted-foreground",
        // Links. A heading's own link isn't underlined.
        "[&_:is(h1,h2,h3,h4,h5,h6)_a:not([data-slot])]:no-underline [&_a:not([data-slot])]:rounded-sm [&_a:not([data-slot])]:underline [&_a:not([data-slot])]:decoration-brand [&_a:not([data-slot])]:underline-offset-4 [&_a:not([data-slot])]:outline-none [&_a:not([data-slot])]:hover:text-muted-foreground [&_a:not([data-slot])]:focus-visible:ring-3 [&_a:not([data-slot])]:focus-visible:ring-ring/50 [&_a:not([data-slot])]:active:text-muted-foreground",
        // Keys, as Kbd draws them.
        "[&_kbd:not([data-slot])]:rounded-sm [&_kbd:not([data-slot])]:bg-muted [&_kbd:not([data-slot])]:box-decoration-clone [&_kbd:not([data-slot])]:px-1 [&_kbd:not([data-slot])]:py-0.5 [&_kbd:not([data-slot])]:font-sans [&_kbd:not([data-slot])]:text-[0.875em] [&_kbd:not([data-slot])]:whitespace-nowrap [&_kbd:not([data-slot])]:text-muted-foreground",
        // A plain fence, as CodeBlock draws it. One that holds a CodeBlock adds nothing.
        "[&_pre:not([data-slot],:has([data-slot]))]:overflow-x-auto [&_pre:not([data-slot],:has([data-slot]))]:rounded-xl [&_pre:not([data-slot],:has([data-slot]))]:border [&_pre:not([data-slot],:has([data-slot]))]:bg-card [&_pre:not([data-slot],:has([data-slot]))]:p-3 [&_pre:not([data-slot],:has([data-slot]))]:font-mono [&_pre:not([data-slot],:has([data-slot]))]:text-[0.8125rem] [&_pre:not([data-slot],:has([data-slot]))]:leading-relaxed [&_pre:not([data-slot],:has([data-slot]))]:[tab-size:2] [&_pre:not([data-slot],:has([data-slot]))]:text-card-foreground",
        // Tables. One wider than the text scrolls sideways, wrapped or not.
        // Chrome and Firefox give a scrolling table a tab stop, so it shows
        // the focus ring.
        "[&_table:not([data-slot])]:block [&_table:not([data-slot])]:max-w-full [&_table:not([data-slot])]:overflow-x-auto [&_table:not([data-slot])]:text-sm [&_table:not([data-slot])]:tabular-nums [&_table:not([data-slot])]:outline-none [&_table:not([data-slot])]:focus-visible:ring-3 [&_table:not([data-slot])]:focus-visible:ring-ring/50 [&_table:not([data-slot])_:is(td,th)]:border-b [&_table:not([data-slot])_:is(td,th)]:px-3 [&_table:not([data-slot])_:is(td,th)]:py-2 [&_table:not([data-slot])_:is(td,th)]:text-start [&_table:not([data-slot])_:is(td,th)]:align-top [&_table:not([data-slot])_:is(td,th):first-child]:ps-0 [&_table:not([data-slot])_:is(td,th):last-child]:pe-0 [&_table:not([data-slot])_:is(td,th)[align=center]]:text-center [&_table:not([data-slot])_:is(td,th)[align=right]]:text-right [&_table:not([data-slot])_td]:min-w-24 [&_table:not([data-slot])_th]:font-normal [&_table:not([data-slot])_th]:whitespace-nowrap [&_table:not([data-slot])_th]:text-muted-foreground",
        // Video, embeds and captions. An embed pasted at its own width narrows to the column.
        "[&_figcaption:not([data-slot])]:mt-2 [&_figcaption:not([data-slot])]:text-sm [&_figcaption:not([data-slot])]:text-pretty [&_figcaption:not([data-slot])]:text-muted-foreground data-[size=sm]:[&_figcaption:not([data-slot])]:text-xs [&_iframe:not([data-slot])]:max-w-full [&_video:not([data-slot])]:max-w-full [&_video:not([data-slot])]:rounded-lg [&_video:not([data-slot])]:outline-1 [&_video:not([data-slot])]:-outline-offset-1 [&_video:not([data-slot])]:outline-black/10 dark:[&_video:not([data-slot])]:outline-white/10",
        className
      ),
      ...props,
    },
    render
  )
}

export { Prose, proseVariants }
