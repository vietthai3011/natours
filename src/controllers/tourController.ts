import {type Locals, type NextFunction, type Request, type Response} from "express";
import {ReasonPhrases, StatusCodes} from "http-status-codes";
import {readFileSync, writeFile} from "fs";
import {z} from "zod";
import {tourSchema} from "../schemas/tour.schema.js";
import {resolvePath} from "../utils/pathUtils.js";


const toursPath = resolvePath(import.meta.url, "../../dev-data/data/tours-simple.json");
const tours = JSON.parse(readFileSync(toursPath, "utf-8")) as { id: number }[];


const idSchema = z.coerce.number().int().positive();

function checkId(_: Request, res: Response, next: NextFunction, value: unknown) {
    const result = idSchema.safeParse(value);

    if (!result.success) {
        console.log(result.error);
        return res
            .status(StatusCodes.BAD_REQUEST)
            .json({status: ReasonPhrases.BAD_REQUEST, message: "Invalid ID."});
    }

    console.log(result.data);
    res.locals.id = result.data;
    next();
}

function checkBody(req: Request, res: Response, next: NextFunction) {
    const result = tourSchema.safeParse(req.body);

    if (!result.success) {
        console.log(result.error.format());

        return res.status(StatusCodes.BAD_REQUEST)
            .send({
                status: ReasonPhrases.BAD_REQUEST,
                message: "Invalid body",     // dạng nested theo field
            });
    }

    req.body = result.data;

    next();
}

function getAllTours(req: Request, res: Response) {
    console.log(req.requestTime);
    res.status(StatusCodes.OK).send({
        requestAt: req.requestTime,
        status: StatusCodes.OK,
        results: tours.length,
        data: {tours},
    });
}

function getTour(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);

    const tour = tours.find((el) => el.id === id);

    if (!tour) {
        return res.status(StatusCodes.NOT_FOUND).json({status: ReasonPhrases.NOT_FOUND});
    }

    return res.status(StatusCodes.OK).json({status: ReasonPhrases.OK, data: {tour}});
}

function createTour(
    req: Request<unknown, unknown, { name: string; duration: string; difficulty: string }>,
    res: Response<number | Locals>,
) {
    const newId = tours[tours.length - 1].id + 1;
    const newTour = Object.assign({id: newId}, req.body);
    tours.push(newTour);

    writeFile(toursPath, JSON.stringify(tours, null, 4), "utf-8", (err) => {
        if (err) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).send();
            return;
        }

        res.status(StatusCodes.CREATED).send({
            status: ReasonPhrases.OK,
            data: {
                tour: newTour,
            },
        });
    });
}

function updateTour(_: Request, res: Response) {
    res.status(StatusCodes.OK).send({
        status: ReasonPhrases.OK,
        data: {
            tour: "<Update tour here...>",
        },
    });
}

function deleteTour(_: Request, res: Response) {
    res.status(StatusCodes.NO_CONTENT).send();
}


export {
    checkId,
    checkBody,
    getAllTours,
    getTour,
    createTour,
    updateTour,
    deleteTour,
};