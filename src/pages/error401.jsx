import ErrorPage from "./ErrorPage";

export default function error401() {
    return (
        <ErrorPage
            code="401"
            message="Unauthorized"
        />
    );
}