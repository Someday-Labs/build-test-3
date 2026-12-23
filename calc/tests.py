from django.test import SimpleTestCase


class AddTest(SimpleTestCase):
    def test_add(self):
        self.assertEqual(2 + 3, 5)
