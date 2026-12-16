import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export type Question = { value: string; question: string; answer: string }

const common: Question[] = [
  {
    value: "billing",
    question: "How am I billed?",
    answer:
      "Each seat is $12 a month. We charge your card on the first of the month and email the receipt to the account owner.",
  },
  {
    value: "cancel",
    question: "Can I cancel anytime?",
    answer:
      "Yes. Cancel in Settings, then Billing. Your plan runs to the end of the month you paid for, and we don’t charge you again.",
  },
  {
    value: "export",
    question: "Can I export my data?",
    answer:
      "Yes, whenever you like. Settings, then Data, then Export sends you every project, with its files and comments, as CSV and JSON.",
  },
  {
    value: "seats",
    question: "How do I add seats?",
    answer:
      "Invite people in Settings, then Members. A new seat is charged only for the days left in the current month.",
  },
  {
    value: "help",
    question: "How do I get help?",
    answer:
      "Email support@example.com or start a chat from the Help menu. We answer within one business day.",
  },
]

export default function Faq({
  questions = common,
}: {
  questions?: Question[]
}) {
  return (
    <section className="flex flex-col gap-3 rounded-xl border bg-card px-5 pt-5 pb-1.5 text-card-foreground">
      <h3 className="text-2xl leading-tight tracking-tight text-balance">
        Common questions
      </h3>
      <Accordion defaultValue={questions.slice(0, 1).map(({ value }) => value)}>
        {questions.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger header={<h4 />}>
              <span className="text-base">{item.question}</span>
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-base leading-6 text-pretty text-muted-foreground">
                {item.answer}
              </p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
