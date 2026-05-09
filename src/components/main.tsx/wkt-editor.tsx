import { Copy, RotateCcw } from 'lucide-react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { useContext } from 'react';
import { AppContext } from '../../contexts/app-context';
import { Field, FieldDescription } from '../ui/field';
import { toast } from 'sonner';

const WktEditor: React.FC = () => {
  const { wktString, setWktString, handleReset, handleSubmit, errorWktString } =
    useContext(AppContext);

  const handleCopy = async (): Promise<void> => {
    if (!wktString) return;
    try {
      await navigator.clipboard.writeText(wktString);
      toast.success('Copied to clipboard', { position: 'top-center' });
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  return (
    <div className="shrink-0 w-[360px] flex flex-col gap-2 p-4 border-r-1 border-border box-border">
      <Field aria-invalid={!!errorWktString}>
        <Textarea
          placeholder="Enter Well-known Text"
          aria-invalid={!!errorWktString}
          value={wktString ?? ''}
          onChange={(event) => setWktString(event.target.value)}
        />
        <FieldDescription aria-invalid={!!errorWktString}>
          {errorWktString}
        </FieldDescription>
      </Field>
      <div className="flex justify-between gap-2">
        <Button variant="secondary" size="lg" onClick={handleCopy}>
          <Copy />
          Copy
        </Button>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" size="lg" onClick={handleReset}>
            <RotateCcw />
            Reset
          </Button>
          <Button
            size="lg"
            className="w-[142px]"
            disabled={!wktString}
            onClick={() => {
              if (wktString) {
                handleSubmit(wktString);
              }
            }}
          >
            Submit
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WktEditor;
