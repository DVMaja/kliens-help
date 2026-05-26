const fastify = require("fastify")({
    logger: true
});
const chalk = require("chalk");
const { faker } = require("@faker-js/faker/locale/hu");
const readline = require("readline");

const dataToEntity = (fields, _id = null) => {
    try {
        const entity = {
            id: parseInt(_id ?? idGenerator.next().value),
            name: fields.name.toString(),
            year: parseInt(fields.year),
            biography: fields.biography ? fields.biography.toString() : null,
            createdAt: _id
                ? db.find((ent) => ent.id === parseInt(_id))?.createdAt
                : new Date(),
            updatedAt: new Date()
        };
        return entity;
    } catch (e) {
        throw Error("Unable to parse given data to database entry!");
    }
};

function* _idGenerator() {
    let id = 0;
    for (;;) yield ++id;
}
const idGenerator = _idGenerator();

let db = Array(faker.number.int({ min: 6, max: 10 }))
    .fill(0)
    .map((_) =>
        dataToEntity({
            name: faker.person.fullName(),
            year: faker.number.int({ min: 1900, max: 2024 }),
            biography:
                Math.random() < 0.5
                    ? faker.word.words({ count: { min: 2, max: 4 } })
                    : null
        })
    );

console.log(
    chalk.blue(
        `A backend az egyszerűség kedvéért memóriában tárolja az adatokat, tehát leállításkor vagy újraindításkor az eddigi változások elvesznek!`
    )
);
console.log(
    chalk.yellow(
        `Az adatbázisban jelenleg ${chalk.white(
            db.length
        )} véletlenszerűen generált rekord van.`
    )
);
console.log(
    chalk.yellow(
        `Az ${chalk.white(
            "ENTER"
        )} billentyű lenyomásával bármikor belenézhetsz az aktuálisan tárolt adatokba.`
    )
);

fastify.get("/artists", async (request, reply) => {
    return reply.send(db);
});

fastify.post(
    "/artists",
    {
        schema: {
            body: {
                type: "object",
                required: ["name", "year"],
                properties: {
                    name: { type: "string" },
                    year: { type: "integer" },
                    biography: { type: "string", nullable: true, default: null }
                }
            }
        }
    },
    async (request, reply) => {
        try {
            const entity = dataToEntity(request.body);
            db.push(entity);
            return reply.status(201).send(entity);
        } catch (e) {
            console.log(chalk.red("Az entitás létrehozása nem sikerült!"));
            return reply.status(400).send("Error creating entity.");
        }
    }
);

fastify.patch(
    "/artists/:id",
    {
        schema: {
            body: {
                type: "object",
                properties: {
                    name: { type: "string" },
                    year: { type: "integer" },
                    biography: { type: "string", nullable: true }
                }
            },
            params: {
                type: "object",
                properties: {
                    id: { type: "integer" }
                }
            }
        }
    },
    async (request, reply) => {
        try {
            const entity = db.find((ent) => ent.id === request.params.id);
            if (!entity)
                return reply
                    .status(404)
                    .send(`No entity found for ID ${request.params.id}.`);

            const newEntity = dataToEntity(
                {
                    name: request.body.hasOwnProperty("name")
                        ? request.body.name
                        : entity.name,
                    year: request.body.hasOwnProperty("year")
                        ? request.body.year
                        : entity.year,
                    biography: request.body.hasOwnProperty("biography")
                        ? request.body.biography
                        : entity.biography
                },
                request.params.id
            );

            db = [
                ...db.filter((ent) => ent.id !== request.params.id),
                newEntity
            ];
            db = db.sort((a, b) => a.id - b.id);
            return reply.send(newEntity);
        } catch (e) {
            console.log(chalk.red("Az entitás módosítása nem sikerült!"));
            return reply.status(400).send("Error updating entity.");
        }
    }
);

fastify.delete(
    "/artists/:id",
    {
        schema: {
            params: {
                type: "object",
                properties: {
                    id: { type: "integer" }
                }
            }
        }
    },
    async (request, reply) => {
        const count = db.reduce(
            (counter, ent) => counter + (ent.id === request.params.id ? 1 : 0),
            0
        );
        db = db.filter((ent) => ent.id !== request.params.id);
        return reply.send(count);
    }
);

fastify.register(require("@fastify/cors"), {
    origin: "http://localhost:5173"
});

fastify.listen({ port: 4000 }, (err, address) => {
    if (err) throw err;
    console.log(
        chalk.green(`A Fastify kiszolgáló elindult - ${chalk.yellow(address)}`)
    );
});

readline.emitKeypressEvents(process.stdin);
if (process.stdin.isTTY) process.stdin.setRawMode(true);
process.stdin.on("keypress", (chunk, key) => {
    if (key.ctrl && (key.name === "c" || key.name === "d")) {
        console.log(chalk.blue("A szerver leáll."));
        process.exit();
    } else if (key.name === "return") {
        console.log(
            `\nA tárolt entitások ${new Date().toLocaleString("hu-hu")}-kor:`
        );
        console.table(db);
        console.log();
    }
});
