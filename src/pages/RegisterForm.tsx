import { useForm } from "react-hook-form";
import InputText from "../component/ui/InputText";
import InputPassword from "../component/ui/InputPassword";
import Button from "../component/button";
import Bio from "../component/ui/Bio";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SelectEvent from "../component/ui/SelectEvent";

type FormData = {
    nama:string;
    email:string;
    password:string;
    event: string;
    bio:string;
    password_confirm:string;
};

const schema = z.object({
    nama:z.string().min(1, "Nama harus diisi"),
    email:z.string().min(1, "Email harus diisi"),
    password:z.string().min(8, "Password harus minimal 8 karakter"),
    password_confirm:z.string().min(8, "Minimal 8 karakter"),
    event:z.string().min(1, "Pilih Event"),
    bio:z.string().min(1, "Bio harus diisi"),
}).
    refine((data) => data.password === data.password_confirm, {
    message: "Password dan konfirmasi password harus sama",
    path: ["password_confirm"],
});

const SelectEvents = [
    { label: "Seminar", value: "seminar" },
    { label: "Workshop", value: "workshop" },
];

export default function RegisterForm() {
    const {register, handleSubmit, formState: {errors, isSubmitting}
    } = useForm <FormData>({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (data: FormData) => {
      try {
        // simulasi request API
        await new Promise((resolve) => setTimeout(resolve, 2000));
        console.log(data);
      } catch (error) {
        console.error("Error saat submit:", error);
      }
    };

    return ( 
        <div className="min-h-screen flex justify-center items-center">
        <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-sm border border-gray-100 ">
            <form onSubmit={handleSubmit(onSubmit)}>
                {/* nama */}
                <InputText label="Nama" nama="nama" register={register} error={errors.nama?.message} />

                {/* email */}
                <InputText label="Email" nama="email" register={register} error={errors.email?.message} />

                {/* password */}
                    <InputPassword 
                        label="Password"
                        nama="password"
                        register={register}
                        error={errors.password?.message}
                    />

                {/* password_confirm */}
                    <InputPassword 
                        label="Password_confirm"
                        nama="password_confirm"
                        register={register}
                        error={errors.password?.message}
                    />

                {/* event */}
                    <SelectEvent
                        label="event"
                        nama="event"
                        options={SelectEvents}
                        register={register}
                        error={errors.event?.message}
                    />

                {/* bio */}
                    <Bio
                        label="Bio"
                        nama="bio"
                        register={register} 
                        error={errors.bio?.message}
                    />

                {/* button */}
                <Button label={isSubmitting ? "Loading..." : "Register"} variant="primary" />
            </form>
        </div>
        </div>
    );
}