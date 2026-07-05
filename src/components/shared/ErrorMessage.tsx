import { Container } from "./Container";
import { Text } from "./Text";

interface Props {
    error?: string;
}

const ErrorMessage = ({ error }: Props) => {
    return (
        <Container>
            <Text>{ error ? error : 'Connection error.' }</Text>
        </Container>
    );
}

export default ErrorMessage;