
    import { useForm } from "react-hook-form";
    import InputText from "../component/ui/InputText";
    import InputPassword from "../component/ui/InputPassword";
    import Button from "../component/button";

    import { zodResolver } from "@hookform/resolvers/zod";
    import { z } from "zod";

    type FormData = {
        email:string;
        password:string;
    };

    const schema = z.object({
        email:z.string().min(1, "Email harus diisi"),
        password:z.string().min(8, "Password harus minimal 8 karakter"),
    });

    export default function LoginForm() {
        const {register, handleSubmit, formState: {errors},
        } = useForm <FormData>({
            resolver: zodResolver(schema),
        });

        const onSubmit = (data: FormData) => {
        console.log(data);
        };

        return ( 
            <div className="min-h-screen flex justify-center items-center">
            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-sm border border-gray-100">
                <form onSubmit={handleSubmit(onSubmit)}>
                    
                    <InputText label="email" nama="email" register={register} error={errors.email?.message} />

                    
                        <InputPassword 
                            label="password"
                            nama="password"
                            register={register}
                            error={errors.password?.message}
                        />

                    
                    <Button label="Login" variant="primary" />
                </form>
            </div>
            </div>
        );
    } 

