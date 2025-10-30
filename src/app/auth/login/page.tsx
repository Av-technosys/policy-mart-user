"use client";
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  H1,
  H2,
  H3,
  H4,
  P,
} from "@/components";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";
import { Toaster } from "@/components/ui/sonner";
import Image from "next/image";
import React from "react";
import { toast } from "sonner";

const page = () => {
  const [phoneNumber, setPhoneNumber] = React.useState("");
  const [isVerifyClicked, setIsVerifyClicked] = React.useState(false);
  const [otp, setOtp] = React.useState("");
  function phoneNumberChangeHandler(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.value.length <= 10) {
      setPhoneNumber(e.target.value);
    }
  }
  function otpChangeHandler(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.value.length <= 6) {
      setOtp(e.target.value);
    }
  }
  function handleOTPSend() {
    if (phoneNumber.length !== 10) {
      toast.error("Please enter a valid phone number");
      return;
    }
    setIsVerifyClicked(true);
  }
  function handleLoginSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (otp.length !== 6) {
      toast.error("Please enter a valid otp");
      return;
    }
    console.log(phoneNumber, otp);
    toast.success("Login Successfull");
  }
  return (
    <>
      <Toaster position="top-center" />
      <div className=" grid grid-cols-1 lg:grid-cols-2 w-screen h-screen">
        <div className=" max-w-80 flex flex-col items-center text-center w-full mx-auto my-auto space-y-2">
          <Image
            src={"/logo.png"}
            alt="asfd"
            height={400}
            width={400}
            className=" h-16 w-auto object-contain"
          />
          <H4>Sing In</H4>
          <P className="text-[#3F98A7]">
            How to i get started lorem ipsum dolor at?
          </P>
          <form onSubmit={handleLoginSubmit} className=" flex flex-col gap-4">
            <InputGroup>
              <InputGroupAddon>+91</InputGroupAddon>
              <InputGroupInput
                value={phoneNumber}
                onChange={phoneNumberChangeHandler}
                placeholder="XXXXX-XXXXX"
                type="number"
                className="appearance-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              <InputGroupAddon align={"inline-end"}>
                <InputGroupButton onClick={handleOTPSend}>
                  verify
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            {isVerifyClicked && (
              <>
                <InputGroup>
                  <Input
                    value={otp}
                    onChange={otpChangeHandler}
                    placeholder="OTP"
                  />
                </InputGroup>
                <Button type="submit" className=" rounded-full w-full">
                  Submit
                </Button>
              </>
            )}

            <div className=" flex gap-4 items-center">
              <div className=" w-full h-[1px] bg-[#3F98A7]"></div>
              <p className={" text-gray-700 whitespace-nowrap"}>
                <span className=" font-semibold text-black">Login</span> with
                others
              </p>
              <div className=" w-full h-[1px] bg-[#3F98A7]"></div>
            </div>
            <Button variant={"outline"} className=" text-gray-700">
              <Image
                src={"/auth/whatsapp-icon.png"}
                alt="whatsapp"
                height={20}
                width={20}
              />{" "}
              Login with
              <span className="font-semibold text-black">Whatsapp</span>
            </Button>
            <Button variant={"outline"} className=" text-gray-700">
              <Image
                src={"/auth/google-icon.png"}
                alt="whatsapp"
                height={20}
                width={20}
              />{" "}
              Login with
              <span className="font-semibold text-black">Google</span>
            </Button>
          </form>
        </div>
        <div className=" hidden lg:block relative overflow-hidden w-full h-full">
          <Image
            src={"/auth/userloginright.png"}
            alt="chair"
            height={400}
            width={400}
            className=" h-full w-auto object-contain ml-auto"
          />
          {/* <Card className="  relative max-w-[32rem] bg-transparent rounded-4xl h-full max-h-[32rem] ">
          <div className=" bg-white/20 blur-sm rounded-2xl h-full w-full absolute inset-0"></div>
          <CardContent>
            <H2 className=" text-white">
              Access your personalized policy dashboard securely. Log in to
              manage documents, track updates, and stay informed about your
              policy details.
            </H2>
          </CardContent>
          <div className=" size-24 absolute -bottom-4 -left-4">
            <Image
              src={"/user-login-circle.png"}
              alt="circle"
              height={400}
              width={400}
            />
          </div>
        </Card>
        <div className=" size-[30rem] absolute right-0 bottom-0">
          <Image
            src={"/user-login-chair.png"}
            alt="chair"
            height={400}
            width={400}
            className=" h-full w-full overscroll-contain"
          />
        </div> */}
        </div>
      </div>
    </>
  );
};

export default page;
