import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import session from "express-session";
import MongoStore from "connect-mongo";

const app = express();
const PORT = 1312;

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}
));
app.use(express.json());

const mongoLink =
	"mongodb+srv://andyblidaru_db_user:T2UAaLm92IrGcx5R@probait.fiyp72c.mongodb.net/";

mongoose
	.connect(mongoLink)
	.then(() => {
		console.log("connect good");
	})
	.catch((e) => {
		console.log(e);
	});

app.use(
	session({
		secret: "aaabbbcccddd",
		resave: false,
		saveUninitialized: false,
		store: MongoStore.create({
			mongoUrl: mongoLink,
			collectionName: "sessions",
		}),
	}),
);

const userSchema = new mongoose.Schema({
	name: String,
	parola: String,
	mail: String,
	nrTel: String,
});

const userModel = new mongoose.model("users", userSchema);

app.post("/user-post", async (req, res) => {
	try {
		const foundUser = await userModel.findOne({ mail: req.body.mail });
		if (foundUser) {
			return res.status(409).json();
		}

		const user = await userModel.create({
			name: req.body.name,
			parola: req.body.parola,
			mail: req.body.mail,
			nrTel: req.body.nrTel,
		});

		res.status(201).json(user);
	} catch (error) {
		return res.status(500).json();
	}
});

app.post("/login", async (req, res) => {
	const foundUser = await userModel.findOne({ mail: req.body.mail });
	if (!foundUser) {
		return res.status(401).send("Nuexista user cu acel email");
	}
    if (foundUser.parola !== req.body.parola) {
		return res.status(401).send("Parola incorecta");
	} else {
		req.session.user = foundUser;
		req.session.userId = foundUser._id.toString();
        return res.sendStatus(204);
	}
    return res.status(200).send()
});

app.post("/logout", (req, res, next) => {
    req.session.destroy((error) => {
        if (error) {
            return next(error);
        }
        res.clearCookie("connect.sid");
        return res.sendStatus(204);
    });
});

app.get("/session", async (req, res) => {
    if (!req.session.userId) {
        return res.sendStatus(401)
    }

    return res.sendStatus(200);
})

app.get("/me", async (req, res) => {
    if (!req.session.user) {
        return res.sendStatus(401);
    }
    const name = req.session.user.name;
    const mail = req.session.user.mail;
    const nrTel = req.session.user.nrTel;
    return res.status(200).json({ name, mail, nrTel });
});

app.listen(PORT, () => {
	console.log("port good");
});
