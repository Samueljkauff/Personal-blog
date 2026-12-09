import { useState } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import type { User } from "../interfaces/User";
import * as authService from '../axios/authService';

export function Admin() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    async function handleSubmit() {
        const user = { email, password } as User

        const hey = authService.login(user);

        console.log(hey);
    }

    function handleReset() {
        
    }

    return (
        <form>
            <h1>Welcome Back Sam!</h1>
            <p>Enter your credentials and track your learning.</p>
            <Input
                value={email}
                type="text"
                placeholder="Enter your email"
                label="Email"
                onChange={(event) => setEmail(event.currentTarget.value)}
            />
            <Input
                value={password}
                type="password"
                placeholder="Enter your password"
                label="Password"
                onChange={(event) => setPassword(event.currentTarget.value)}
            />
            <div>
                <Button type="reset" label="Reset" onClick={handleReset} />
                <Button type="submit" label="Submit" onClick={handleSubmit} />
            </div>
        </form>
    );
}