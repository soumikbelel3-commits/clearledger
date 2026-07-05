"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  featuredResources,
  helpTopics,
  blogPosts,
} from "@/lib/content/resources";

export default function ResourcesPage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email) setSubscribed(true);
  }

  return (
    <>
      <PageHeader
        title="Resources"
        subtitle="Guides, help articles, and insights to help you master business finance."
      />
      <section id="guides" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-semibold">Featured guides</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredResources.map((resource) => (
              <article
                key={resource.id}
                className="rounded-2xl border border-border p-6 transition-shadow hover:shadow-lg"
              >
                <span className="text-xs font-medium text-primary">
                  {resource.category}
                </span>
                <h3 className="mt-2 text-lg font-semibold">{resource.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {resource.description}
                </p>
                <p className="mt-4 text-xs text-muted-foreground">
                  {resource.readTime}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="help"
        className="scroll-mt-24 border-t bg-gray-50 px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold">Help center</h2>
          <ul className="mt-8 divide-y divide-border rounded-2xl border border-border bg-white">
            {helpTopics.map((topic) => (
              <li key={topic}>
                <button className="w-full px-6 py-4 text-left text-sm transition-colors hover:bg-gray-50">
                  {topic}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="blog" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold">From the blog</h2>
          <div className="mt-8 space-y-6">
            {blogPosts.map((post) => (
              <article
                key={post.title}
                className="rounded-2xl border border-border p-6 transition-shadow hover:shadow-lg"
              >
                <p className="text-xs text-muted-foreground">{post.date}</p>
                <h3 className="mt-1 text-lg font-semibold">{post.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {post.excerpt}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hero-gradient px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-md text-center">
          <h2 className="text-2xl font-semibold">Stay in the loop</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Get finance tips and product updates delivered to your inbox.
          </p>
          {subscribed ? (
            <p className="mt-6 text-sm font-medium text-primary">
              Thanks for subscribing!
            </p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="mt-6 flex gap-2"
            >
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit">Subscribe</Button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
