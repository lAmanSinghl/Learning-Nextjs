import {submitAction} from "@/actions/form.js"

export default function Home() {



  return (
    <div className="w-2/3 h-2/3 mx-auto my-12">
      <form action={submitAction}>
        <div className="m-2">
          <label htmlFor="name">Name</label>
          <input type="text" name="name" id="name" className="text-red-950 mx-4 bg-green-500 " />
        </div>
        <div className="m-2">
          <label htmlFor="add">Address</label>
          <input type="text" name="add" id="add"className="text-red-950 mx-4 bg-green-500" />
        </div>
        <button className="m-2 border-amber-50 border-2 rounded-2xl p-2">Submit</button>
      </form>
    </div>
  );
}
