"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ChefHat, Clock, Flame, Users } from "lucide-react";

function RecipeCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="recipe-card">
      <div className="recipe-card-header">
        <ChefHat className="h-5 w-5 text-primary" />
        <span className="recipe-card-title">Recipe</span>
      </div>
      {children}
    </div>
  );
}

function extractMetaFromContent(content: string) {
  const timeMatch = content.match(/(?:time|cook time|prep time|duration)[\s:]*([^\n]+)/i);
  const difficultyMatch = content.match(/(?:difficulty|level)[\s:]*([^\n]+)/i);
  const servingsMatch = content.match(/(?:serving|portion|yield)[\s:]*([^\n]+)/i);

  return {
    time: timeMatch?.[1]?.trim(),
    difficulty: difficultyMatch?.[1]?.trim(),
    servings: servingsMatch?.[1]?.trim(),
  };
}

function RecipeMeta({ content }: { content: string }) {
  const meta = extractMetaFromContent(content);

  if (!meta.time && !meta.difficulty && !meta.servings) {
    return null;
  }

  return (
    <div className="recipe-card-meta">
      {meta.time && (
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {meta.time}
        </span>
      )}
      {meta.difficulty && (
        <span className="flex items-center gap-1">
          <Flame className="h-3 w-3" />
          {meta.difficulty}
        </span>
      )}
      {meta.servings && (
        <span className="flex items-center gap-1">
          <Users className="h-3 w-3" />
          {meta.servings}
        </span>
      )}
    </div>
  );
}

function isRecipeContent(content: string) {
  const recipeIndicators = [
    /ingredients?/i,
    /instructions?/i,
    /steps?/i,
    /bahan/i,
    /langkah/i,
    /cara memasak/i,
    /resep/i,
  ];

  return recipeIndicators.some((pattern) => pattern.test(content));
}

export function MarkdownMessage({ content }: { content: string }) {
  const showRecipeCard = isRecipeContent(content);

  const markdown = (
    <div className="prose-culinary">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h1 className="font-heading">{children}</h1>,
          h2: ({ children }) => <h2 className="font-heading">{children}</h2>,
          h3: ({ children }) => <h3 className="font-heading">{children}</h3>,
          table: ({ children }) => (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => <thead className="bg-muted">{children}</thead>,
          th: ({ children }) => (
            <th className="border border-border px-3 py-2 text-left font-semibold text-foreground">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-border px-3 py-2 text-foreground/90">
              {children}
            </td>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-primary/50 bg-primary/5 pl-4 pr-3 py-2 rounded-r-md">
              {children}
            </blockquote>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );

  if (showRecipeCard) {
    return (
      <RecipeCard>
        <RecipeMeta content={content} />
        {markdown}
      </RecipeCard>
    );
  }

  return markdown;
}
