import type {Request, Response} from "express";
import {StatusCodes} from "http-status-codes";

function getUser(_: Request, res: Response) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send({
        status: "Error",
        message: "This routes is not yes defined.",
    });
}

function createUser(_: Request, res: Response) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send({
        status: "Error",
        message: "This routes is not yes defined.",
    });
}

function updateUser(_: Request, res: Response) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send({
        status: "Error",
        message: "This routes is not yes defined.",
    });
}

function deleteUser(_: Request, res: Response) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send({
        status: "Error",
        message: "This routes is not yes defined.",
    });
}

function getAllUsers(_: Request, res: Response) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send({
        status: "Error",
        message: "This routes is not yes defined.",
    });
}

export {
    getAllUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser,
};