import { ValidationError } from "#utils/errors";

const validate = (schema, location = "body") => {
    return (req, res, next) => {
        try {
            const parsed = schema.parse(req[location]);

            req.validated ??= {};
            req.validated[location] = parsed;

            next();
        } catch (err) {
            const error = new ValidationError(err);
            next(error);
        }
    };
};

export {
    validate
};