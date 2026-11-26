const request = require("supertest");
const app = require("./app");

describe("Express server", () => {
    test("GET /hello returns greeting", async () => {
        const res = await request(app).get("/hello");
        expect(res.statusCode).toBe(200);
        expect(res.text).toBe("Hello, CI/CD!");
    });

    test("GET /add/2/3 returns 5", async () => {
        const res = await request(app).get("/add/2/3");
        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({ result: 5 });
    });

    test("GET /add/x/3 returns 400", async () => {
        const res = await request(app).get("/add/x/3");
        expect(res.statusCode).toBe(400);
    });

    test("unknown route returns 404", async () => {
        const res = await request(app).get("/nope");
        expect(res.statusCode).toBe(404);
    });
});