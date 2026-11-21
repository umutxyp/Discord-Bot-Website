"use client";

import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { LinkButton } from "./LinkButton";

function Plan({ plan, premium, ctaUrl, visible }) {
    const [all, setAll] = useState(false);
    const list = all ? plan.features : plan.features.slice(0, visible);
    const more = plan.features.length - visible;
    return (
        <Card className={cn("gap-0 py-0", plan.featured && "border-primary")} data-plan>
            <CardHeader className="gap-1 px-7 pt-7">
                {/* the line is kept on every card so that names, prices and buttons sit level */}
                <p className="mb-1 min-h-4 text-xs font-medium text-brand">{plan.featured ? plan.badge : ""}</p>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="px-7 pb-7">
                <p className="mt-6 flex items-baseline gap-1.5">
                    <span className="text-4xl font-semibold tracking-tight">{plan.price}</span>
                    <span className="text-sm text-muted-foreground">{premium.perMonth}</span>
                </p>
                <LinkButton href={ctaUrl} size="lg" variant={plan.featured ? "default" : "outline"} className="mt-6 w-full">
                    {plan.cta}
                    <ArrowRight />
                </LinkButton>
                <ul className="mt-7 space-y-3 border-t pt-7 text-sm" data-features>
                    {list.map((feature) => (
                        <li key={feature} className="flex gap-3 leading-relaxed text-muted-foreground">
                            <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                            {feature}
                        </li>
                    ))}
                </ul>
                {more > 0 && !all && (
                    <button
                        type="button"
                        onClick={() => setAll(true)}
                        data-more
                        className="mt-5 flex cursor-pointer items-center gap-1.5 text-sm text-brand underline-offset-4 hover:underline"
                    >
                        {premium.moreIncluded.replace("{count}", more)}
                        <ChevronDown className="size-4" aria-hidden="true" />
                    </button>
                )}
            </CardContent>
        </Card>
    );
}

export function PremiumTabs({ premium, ctaUrl }) {
    const categories = premium.categories;
    return (
        <Tabs defaultValue={categories[0].key} className="gap-0">
            <TabsList aria-label={premium.title} className="h-auto w-full sm:w-fit">
                {categories.map((category) => (
                    <TabsTrigger key={category.key} value={category.key} className="h-9 px-4 whitespace-normal sm:whitespace-nowrap" data-tab={category.key}>
                        {category.label}
                    </TabsTrigger>
                ))}
            </TabsList>
            {categories.map((category) => (
                <TabsContent key={category.key} value={category.key} className="rise mt-12">
                    <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{category.title}</h2>
                    <p className="mt-3 max-w-2xl text-muted-foreground">{category.subtitle}</p>
                    <div className={cn("mt-10 grid items-start gap-6", category.plans.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2 lg:max-w-4xl")}>
                        {category.plans.map((plan) => (
                            <Plan key={plan.name} plan={plan} premium={premium} ctaUrl={ctaUrl} visible={category.key === "personal" ? 8 : 6} />
                        ))}
                    </div>
                </TabsContent>
            ))}
        </Tabs>
    );
}
