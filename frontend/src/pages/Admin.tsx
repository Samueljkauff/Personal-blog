import { useState } from "react";
import type { SubmitEvent } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import * as authService from '../axios/authService';
import { useNavigate } from "react-router";

interface AdminProps {
    setIsAdmin: (value: boolean) => void,
}

export function Admin({ setIsAdmin }: AdminProps) {

    const nav = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    let [error, setError] = useState('');

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        if(!password.trim() || !email.trim()) {
            return;
        }

        try {
            setError('');

            const user = {
                email: email.trim().toLowerCase(),
                password
            };

            const response = await authService.login(user);
            
            if(!response) {
                return;
            } else {
                setIsAdmin(true);
                nav('/about')
            }

        } catch (err) {
            setError('Invalid email or password');
        }
    }

    function handleReset() {
        setEmail('');
        setPassword('');
    }

    return (
        <div className="flex justify-center items-center w-full h-full">
            <form className="card flex flex-col w-1/2 h-2/3 items-center justify-around" onSubmit={handleSubmit}>
            <div className="flex w-full flex-col items-center gap-2">
                <h1 className="text-3xl">Welcome Back Sam!</h1>
                <p>Enter your credentials and track your learning.</p>
                <hr className="w-full" />
            </div>
            <div className="flex w-7/8 flex-col gap-8">
                <Input
                    value={email}
                    type="text"
                    placeholder="Enter your email"
                    label="Email"
                    onChange={(event) => setEmail(event.currentTarget.value)}
                    className=""
                />
                <Input
                    value={password}
                    type="password"
                    placeholder="Enter your password"
                    label="Password"
                    onChange={(event) => setPassword(event.currentTarget.value)}
                />
                <p className="text-red-600! text-xs text-center">{error}</p>
            </div>
                <div className="flex flex-rol justify-between w-7/8">
                    <Button type="reset" label="Reset" onClick={handleReset} />
                    <Button type="submit" label="Submit" />
                </div>
            </form>
        </div>
    );
}