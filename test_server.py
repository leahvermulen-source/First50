import unittest
from server import extract_text
class ServerTests(unittest.TestCase):
    def test_extracts_all_message_content_not_reasoning(self):
        data={"output":[{"type":"reasoning"},{"type":"message","content":[{"type":"output_text","text":"first"},{"type":"refusal","refusal":"x"},{"type":"output_text","text":"second"}]}]}
        self.assertEqual(extract_text(data),"first\nsecond")
    def test_empty_response(self):
        self.assertEqual(extract_text({"output":[]}),"")
if __name__ == "__main__":
    unittest.main()
