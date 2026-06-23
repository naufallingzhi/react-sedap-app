import ErrorPage from "./ErrorPage";

export default function error403() {
    return (
        <ErrorPage
            code="403"
            message="Forbidden"
        />
    );
}