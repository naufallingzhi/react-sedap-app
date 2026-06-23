import ErrorPage from "./ErrorPage";

export default function error400() {
    return (
        <ErrorPage
            code="400"
            message="Bad Request"
        />
    );
}