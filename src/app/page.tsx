import {
  Blockquote,
  Button,
  Card,
  CardContent,
  CardFooter,
  H1,
} from "@/components";
import Link from "next/link";

export default function Home() {
  return (
    <div className=" p-12">
      <Card>
        <CardFooter>
          <Link href="/auth/login">
            <Button className=" ">Log in</Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
