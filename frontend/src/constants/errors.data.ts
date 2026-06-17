/** 404 + runtime error page copy. */
export const NOT_FOUND = {
  code: "404",
  title: "Page not found",
  description: "The page you're looking for doesn't exist or has moved.",
  cta: "Back to Home",
} as const;

export const ERROR_PAGE = {
  title: "Something went wrong",
  description: "An unexpected error occurred. Please try again.",
  cta: "Try again",
} as const;
