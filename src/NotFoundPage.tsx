import { useNavigate } from 'react-router-dom';
import { Button, Card, CardBody, CardHeader } from '@heroui/react';

const NotFoundPage = () => {
    const navigate = useNavigate();

    return (
        <div className="flex justify-center items-center min-h-screen px-4">
            <Card className="max-w-md w-full">
                <CardHeader className="flex flex-col items-center justify-center pt-6 pb-2">
                    <h1 className="text-9xl font-bold text-primary">404</h1>
                    <p className="text-2xl font-semibold mt-4">Page Not Found</p>
                </CardHeader>
                <CardBody className="flex flex-col items-center gap-4 pb-6">
                    <p className="text-center text-default-500">
                        Sorry, the page you are looking for does not exist or has been moved.
                    </p>
                    <div className="flex gap-3 mt-4">
                        <Button
                            color="primary"
                            variant="solid"
                            onPress={() => navigate('/')}
                        >
                            Go Home
                        </Button>
                        <Button
                            color="default"
                            variant="flat"
                            onPress={() => navigate(-1)}
                        >
                            Go Back
                        </Button>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
};

export default NotFoundPage;
