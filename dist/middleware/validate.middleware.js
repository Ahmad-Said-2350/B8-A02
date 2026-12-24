export const validate = (schema, target = "body") => {
    return (req, res, next) => {
        const dataToCheck = req[target];
        const result = schema.safeParse(dataToCheck);
        if (!result.success) {
            const errors = result.error.issues.map((issue) => {
                return {
                    field: issue.path.join("."),
                    message: issue.message,
                };
            });
            return res.status(400).json({
                success: false,
                message: "Validation Error",
                errors: errors,
            });
        }
        if (target === "body") {
            req.body = result.data;
        }
        next();
    };
};
//# sourceMappingURL=validate.middleware.js.map