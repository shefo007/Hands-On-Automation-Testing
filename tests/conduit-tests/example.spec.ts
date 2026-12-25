import { test, expect } from "@playwright/test";

let authToken: string;

test.beforeAll("Get fresh token", async ({ request }) => {
  // Login to get the auth token
  const tokenResponse = await request.post(
    "https://conduit-api.bondaracademy.com/api/users/login",
    {
      data: {
        user: { email: "shefo.qa26@yopmail.com", password: "shefoqa26" },
      },
    },
  );

  const tokenResponseJSON = await tokenResponse.json();
  authToken = `Token ` + tokenResponseJSON.user.token;
});

test("Get Test Tags", async ({ request }) => {
  const tagsResponse = await request.get(
    "https://conduit-api.bondaracademy.com/api/tags",
  );
  const tagsResponseJSON = await tagsResponse.json();

  expect(tagsResponse.status()).toEqual(200);
  expect(tagsResponseJSON.tags[0]).toEqual("Test");
  expect(tagsResponseJSON.tags.length).toBeLessThanOrEqual(10);
});

test("Get All Articles", async ({ request }) => {
  const articlesResponse = await request.get(
    "https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0",
  );
  const articlesResponseJSON = await articlesResponse.json();

  expect(articlesResponse.status()).toBe(200);
  expect(articlesResponseJSON.articles.length).toBeLessThanOrEqual(10);
  expect(articlesResponseJSON.articlesCount).toEqual(10);
});

test("Create and Delete Article", async ({ request }) => {
  
  // Create a new article
  const newArticleResponse = await request.post(
    "https://conduit-api.bondaracademy.com/api/articles/",
    {
      data: {
        article: {
          title: "Test1",
          description: "Test desc",
          body: "test body",
          tagList: [],
        },
      },
      headers: {
        Authorization: authToken,
      },
    },
  );

  const newArticleResponseJSON = await newArticleResponse.json();
  const articleSlug = newArticleResponseJSON.article.slug;

  expect(newArticleResponse.status()).toEqual(201);
  expect(newArticleResponseJSON.article.title).toEqual("Test1");

  // Delete the created article
  const deleteArticleResponse = await request.delete(
    `https://conduit-api.bondaracademy.com/api/articles/${articleSlug}`,
    {
      headers: {
        Authorization: authToken,
      },
    },
  );

  expect(deleteArticleResponse.status()).toEqual(204);
});

test("Create, Update and Delete Article", async ({ request }) => {
  
  // Create a new article
  const newArticleResponse = await request.post(
    "https://conduit-api.bondaracademy.com/api/articles/",
    {
      data: {
        article: {
          title: "Test2",
          description: "Test desc",
          body: "test body",
          tagList: [],
        },
      },
      headers: {
        Authorization: authToken,
      },
    },
  );

  const newArticleResponseJSON = await newArticleResponse.json();
  const articleSlug = newArticleResponseJSON.article.slug;

  expect(newArticleResponse.status()).toEqual(201);
  expect(newArticleResponseJSON.article.title).toEqual("Test1");

  // Update the created article
  const updateArticleResponse = await request.put(
    `https://conduit-api.bondaracademy.com/api/articles/${articleSlug}`,
    {
      data: {
        article: {
          title: "Updated Test2",
          description: "Updated Test desc",
          body: "Updated test body",
          tagList: [],
        },
      },
      headers: {
        Authorization: authToken,
      },
    },
  );

  const updateArticleResponseJSON = await updateArticleResponse.json();
  const updatedArticleSlug = updateArticleResponseJSON.article.slug;

  expect(updateArticleResponse.status()).toEqual(200);
  expect(updateArticleResponseJSON.article.title).toEqual("Updated Test1");

  // Delete the created article
  const deleteArticleResponse = await request.delete(
    `https://conduit-api.bondaracademy.com/api/articles/${updatedArticleSlug}`,
    {
      headers: {
        Authorization: authToken,
      },
    },
  );

  expect(deleteArticleResponse.status()).toEqual(204);
});
