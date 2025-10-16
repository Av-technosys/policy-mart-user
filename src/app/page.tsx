import {
  Blockquote,
  Button,
  Card,
  CardContent,
  CardFooter,
  H1,
} from "@/components";

export default function Home() {
  return (
    <div className=" p-12">
      <Card>
        <CardContent>
          <Blockquote>Home</Blockquote>
        </CardContent>
        <CardFooter>
          <Button className=" ">Hello</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
