import { test } from "../../utils/fixtures";
import { expect } from "@playwright/test";

let authToken: string;

test.beforeAll("Get fresh token", async ({ api }) => {
  // Login to get the auth token

  const tokenResponse = await api
    .path("/users/login")
    .body({ user: { email: "shefo.qa26@yopmail.com", password: "shefoqa26" } })
    .postRequest(200);

  authToken = `Token ` + tokenResponse.user.token;
});

test("Get Articles", async ({ api }) => {
  const response = await api
    .path("/articles")
    .params({ limit: 10, offset: 0 })
    .getRequest(200);
  expect(response.articles.length).toBeLessThanOrEqual(10);
  expect(response.articlesCount).toEqual(10);
});

test("Get Test Tags", async ({ api }) => {
  const response = await api.path("/tags").getRequest(200);
  expect(response.tags[0]).toEqual("Test");
  expect(response.tags.length).toBeLessThanOrEqual(10);
});

test("Create and Delete Article", async ({ api }) => {
  // Create a new article
  const newArticleResponse = await api
    .path("/articles/")
    .headers({ Authorization: authToken })
    .body({
      article: {
        title: "Test1",
        description: "Test desc",
        body: "test body",
        tagList: [],
      }
    })
    .postRequest(201);

    expect(newArticleResponse.article.title).toEqual("Test1");
    const articleSlug = newArticleResponse.article.slug;

    const articlesResponse = await api
        .path("/articles")
        .headers({Authorization: authToken})
        .params({limit: 10, offset: 0})
        .getRequest(200);
    expect(articlesResponse.articles[0].title).toEqual("Test1");

    // Delete the article
    const deleteResponse = await api
        .path(`/articles/${articleSlug}`)
        .headers({Authorization: authToken})
        .deleteRequest(204);
});


test("Create, Update and Delete Article", async ({ api }) => {
  // Create a new article
  const newArticleResponse = await api
    .path("/articles/")
    .headers({ Authorization: authToken })
    .body({
      article: {
        title: "Test2",
        description: "Test desc",
        body: "test body",
        tagList: [],
      }
    })
    .postRequest(201);

    expect(newArticleResponse.article.title).toEqual("Test2");
    const articleSlug = newArticleResponse.article.slug;

    const articlesResponse = await api
        .path("/articles")
        .headers({Authorization: authToken})
        .params({limit: 10, offset: 0})
        .getRequest(200);
    expect(articlesResponse.articles[0].title).toEqual("Test2");

    // Update the article
    const updateArticleResponse = await api
        .path(`/articles/${articleSlug}`)
        .headers({Authorization: authToken})
        .body({
            article: {
                title: "Updated Test2",
                description: "Updated Test desc",
                body: "Updated test body",
                tagList: [],
            }
        })
        .putRequest(200);

    expect(updateArticleResponse.article.title).toEqual("Updated Test2");
    const updatedArticleSlug = updateArticleResponse.article.slug;

    const updatedArticlesResponse = await api
        .path("/articles")
        .headers({Authorization: authToken})
        .params({limit: 10, offset: 0})
        .getRequest(200);
    expect(updatedArticlesResponse.articles[0].title).toEqual("Updated Test2");

    // Delete the article
    const deleteResponse = await api
        .path(`/articles/${updatedArticleSlug}`)
        .headers({Authorization: authToken})
        .deleteRequest(204);
});
