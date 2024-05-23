import React, { useRef, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import DefaultLayout from "@/components/layouts";
import EditorLayout from "@/components/layouts/EditorLayout";
import { Box, Input, Typography } from "@mui/material";
import { CustomTextField } from "@/components/textFields/textFields";

const Editor = dynamic(
  () => import("@tinymce/tinymce-react").then((mod) => mod.Editor),
  {
    ssr: false,
  }
);

function index() {
  const editorRef = useRef<any>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const logContent = () => {
    if (editorRef.current) {
      console.log(editorRef.current.getContent());
    }
  };

  return (
    <EditorLayout>
      <div>
        {isClient && (
          <Editor
            onInit={(evt, editor) => (editorRef.current = editor)}
            initialValue="<p>This is the initial content of the editor</p>"
            apiKey="a8jaoh6utfj75js4uuc8uezse6t9dx8mihedp1qohu9ymtne"
            init={{
              height: 500,
              menubar: false,
              plugins: [
                "advlist autolink lists link image charmap print preview anchor",
                "searchreplace visualblocks code fullscreen",
                "insertdatetime media table paste code help wordcount",
              ],
              toolbar:
                "undo redo | formatselect | bold italic backcolor | " +
                "alignleft aligncenter alignright alignjustify | " +
                "bullist numlist outdent indent | removeformat | help",
            }}
          />
        )}
        {/* <button onClick={logContent}>Log editor content</button> */}
      </div>
      <Box sx={{ width: "95%", m: "auto", mt: 3 }}>
        <form>
          <Box sx={{ display: "flex", flexWrap: "wrap" }}>
            <Typography sx={{ width: "95%", m: "auto", mt: 1 }}>
              Author
            </Typography>
            <CustomTextField
              placeholder="Enter phone number"
              sx={{ width: "95%", m: "auto", mt: 1 }}
            />
            <Typography sx={{ width: "95%", m: "auto", mt: 1 }}>
              Publish Date
            </Typography>
            <CustomTextField
              placeholder="Enter phone number"
              sx={{ width: "95%", m: "auto", mt: 1 }}
            />
            <Box sx={{ width: "60%" }}>
              <Typography sx={{ width: "95%", m: "auto", mt: 1 }}>
                Category
              </Typography>
              <CustomTextField
                placeholder="Enter phone number"
                sx={{ width: "95%", m: "auto", mt: 1 }}
              />
            </Box>
            <Box sx={{ width: "40%" }}>
              <Typography sx={{ width: "95%", m: "auto", mt: 1 }}>
                Manage
              </Typography>
              <CustomTextField
                placeholder="Enter phone number"
                sx={{ width: "95%", m: "auto", mt: 1 }}
              />
            </Box>
            <Box sx={{ width: "60%" }}>
              <Typography sx={{ width: "95%", m: "auto", mt: 1 }}>
                Category
              </Typography>
              <CustomTextField
                placeholder="Enter phone number"
                sx={{ width: "95%", m: "auto", mt: 1 }}
              />
            </Box>
            <Box sx={{ width: "40%" }}>
              <Typography sx={{ width: "95%", m: "auto", mt: 1 }}>
                Manage
              </Typography>
              <CustomTextField
                placeholder="Enter phone number"
                sx={{ width: "95%", m: "auto", mt: 1 }}
              />
            </Box>
            <Typography sx={{ width: "95%", m: "auto", mt: 1 }}>
              Hyperlink
            </Typography>
            <CustomTextField
              placeholder="Enter phone number"
              sx={{ width: "95%", m: "auto", mt: 1 }}
            />
            <Typography sx={{ width: "95%", m: "auto", mt: 1 }}>
              Image Alt Text
            </Typography>
            <CustomTextField
              placeholder="Enter phone number"
              sx={{ width: "95%", m: "auto", mt: 1 }}
            />
          </Box>
        </form>
      </Box>
    </EditorLayout>
  );
}

export default index;
