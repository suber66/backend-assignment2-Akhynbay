export const methodNotAllowed = (allowedMethod) => (req, res) => {
    res.set('Allow', allowedMethod.join(', ')).status(405).json({error: {status: 405, message: "Method not allowed"}});
}